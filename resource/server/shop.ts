import { fail, readInt } from "@aicore8/lib/shared";
import {
  aiLog,
  coordsOf,
  hands,
  notify,
  onClientCallback,
  online,
  optionalExport,
  resourceExport,
} from "@aicore8/lib/server";
import { Locale } from "common";
import { nearPlace } from "common/places";
import { EVENTS, type ActionResult } from "common/events";
import { content } from "./content";
import { drops } from "./drops";
import { inventories } from "./registry/registry";
import { SCRIPT_SHOP_ACCOUNTS, scriptShops } from "./scriptShops";

const core = resourceExport("ai-core");

/** Takes `price` from the first of the accounts that has it. */
function pay(
  source: number,
  accounts: string[],
  price: number,
  reason: string,
): boolean {
  if (price <= 0) return true;
  return accounts.some((account) =>
    core.RemoveMoney(source, account, price, reason),
  );
}

onClientCallback(
  EVENTS.buy,
  {
    args: ([shopId, name, count]) => {
      const c = readInt(count, 1, 1000);
      return typeof shopId === "string" &&
        typeof name === "string" &&
        c !== null
        ? [shopId, name.toLowerCase(), c]
        : null;
    },
    lock: true,
  },
  (source, shopId, name, count): ActionResult => {
    if (!hands.free(source)) return fail("INV_ERR_HANDS");
    const inventory = inventories.playerOf(source);
    if (!inventory) return fail("INV_ERR_FAR");
    // A panel shop is checked by place and access; a script shop by being open for this player (its script checked).
    const placeShop = content.shops.get(shopId);
    const shop = placeShop ?? scriptShops.openFor(source, shopId);
    if (!shop) return fail("INV_ERR_FAR");
    if (placeShop) {
      const p = coordsOf(source);
      if (!nearPlace(placeShop, p.x, p.y, p.z)) return fail("INV_ERR_FAR");
      if (!online.allows(source, placeShop.access))
        return fail("INV_ERR_DENIED");
    }
    const product = shop.items.find((row) => row.name === name);
    const def = content.items.get(name);
    if (!product || !def) return fail("INV_ERR_GONE");
    if (!inventory.planAdd(def, count, {})) return fail("INV_ERR_NO_SPACE");
    const price = product.price * count;
    const accounts = placeShop?.accounts ?? SCRIPT_SHOP_ACCOUNTS;
    if (!pay(source, accounts, price, `shop:${shop.id}`))
      return fail("INV_ERR_MONEY");
    inventory.add(def, count);
    aiLog(
      "purchases",
      `bought ${count}x ${def.name} for $${price} at ${shop.id}`,
      { source, metadata: { shop: shop.id, item: def.name, count, price } },
    );
    optionalExport("ai-police")?.ReportSighting(source, "shop");
    return { ok: true };
  },
);

/** One craft at a time per player: the timer takes the ingredients and adds the result when it ends. */
const crafting = new Map<number, ReturnType<typeof setTimeout>>();

type Recipe = NonNullable<
  ReturnType<typeof content.benches.get>
>["recipes"][number];
const partName = (name: string) => content.items.get(name)?.name ?? name;
const hasParts = (
  inventory: NonNullable<ReturnType<typeof inventories.playerOf>>,
  recipe: Recipe,
) =>
  recipe.ingredients.every(
    (part) => inventory.count(partName(part.name)) >= part.count,
  );

onClientCallback(
  EVENTS.craft,
  {
    args: ([benchId, index]) => {
      const i = readInt(index, 0, 100);
      return typeof benchId === "string" && i !== null ? [benchId, i] : null;
    },
    lock: true,
  },
  (source, benchId, index): ActionResult => {
    if (!hands.free(source)) return fail("INV_ERR_HANDS");
    const bench = content.benches.get(benchId);
    const recipe = bench?.recipes[index];
    const inventory = inventories.playerOf(source);
    const p = coordsOf(source);
    if (!bench || !recipe || !inventory || !nearPlace(bench, p.x, p.y, p.z))
      return fail("INV_ERR_FAR");
    if (!online.allows(source, bench.access)) return fail("INV_ERR_DENIED");
    if (crafting.has(source)) return fail("INV_ERR_BUSY");
    const result = content.items.get(recipe.result);
    if (!result) return fail("INV_ERR_GONE");
    if (!hasParts(inventory, recipe)) return fail("INV_ERR_MISSING");
    // Nothing is taken until the time is up: a logout or a cancel loses no ingredient (idea from kora_crafting,
    // GPL-3.0). At the end the bench, the hands and the ingredients are checked again.
    crafting.set(
      source,
      setTimeout(() => {
        crafting.delete(source);
        const own = inventories.playerOf(source);
        if (!own) return;
        const at = coordsOf(source);
        if (!hands.free(source) || !nearPlace(bench, at.x, at.y, at.z))
          return notify(source, Locale("INV_ERR_FAR"), "error");
        // Fired from the bench's job (or out of its gang) while it ran: no result.
        if (!online.allows(source, bench.access))
          return notify(source, Locale("INV_ERR_DENIED"), "error");
        if (!hasParts(own, recipe))
          return notify(source, Locale("INV_ERR_MISSING"), "error");
        for (const part of recipe.ingredients)
          own.remove(partName(part.name), part.count);
        // No room any more: the result goes on the ground at the player's feet (no drop limits: it is owed).
        if (!own.add(result, recipe.count)) {
          const q = coordsOf(source);
          if (!drops.near(q.x, q.y, q.z)?.inventory.add(result, recipe.count))
            drops
              .create(q.x, q.y, q.z, null)
              .inventory.add(result, recipe.count);
        }
        aiLog(
          "crafting",
          `crafted ${recipe.count}x ${result.name} at ${bench.id}`,
          {
            source,
            metadata: {
              bench: bench.id,
              item: result.name,
              count: recipe.count,
            },
          },
        );
      }, recipe.time * 1000),
    );
    return { ok: true };
  },
);

export function cancelCraft(source: number): void {
  const timer = crafting.get(source);
  if (timer) clearTimeout(timer);
  crafting.delete(source);
}
