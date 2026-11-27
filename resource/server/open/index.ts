import { asArgs, fail } from "@aicore8/lib/shared";
import { hands, onClientCallback, onClientEvent } from "@aicore8/lib/server";
import { EVENTS } from "common/events";
import { toOpenTarget } from "common/nuiParsers";
import { inventories } from "../registry/registry";
import { scriptShops } from "../scriptShops";
import { weapons } from "../weapons";
import { open } from "./open";
import { forgetVehicle } from "./vehicleInventory";

on("entityRemoved", (entity: number) => forgetVehicle(entity));

onClientCallback(
  EVENTS.open,
  { args: ([raw]) => asArgs(toOpenTarget(raw)), lock: true },
  (source, target) => {
    if (!inventories.playerOf(source)) return fail("INV_ERR_BUSY");
    if (!hands.free(source)) return fail("INV_ERR_HANDS");
    scriptShops.close(source);
    return open(source, target);
  },
);

// Cuffed or downed: the screen closes and the weapon in hand goes away; every action is refused until the hands are free.
hands.onBlocked((source) => {
  scriptShops.close(source);
  inventories.close(source);
  weapons.holster(source);
  emitNet(EVENTS.closeAll, source);
});

onClientEvent(EVENTS.close, (source) => {
  scriptShops.close(source);
  inventories.close(source);
});
