import { ItemUpdaterFactory } from './item-updater-factory';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

function describeType(value: unknown): string {
  return value === null ? 'null' : typeof value;
}

export class GildedRose {
  items: Array<Item>;
  private readonly updaterFactory: ItemUpdaterFactory;

  constructor(items = [] as Array<Item>, updaterFactory = new ItemUpdaterFactory()) {
    items.forEach((item, position) => {
      if (!(item instanceof Item)) {
        throw new TypeError(`Item expected at position ${position}, ${describeType(item)} given.`);
      }

      if (!item.name) {
        throw new Error(`Item at position ${position} must have a name.`);
      }
    });

    this.items = items;
    this.updaterFactory = updaterFactory;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterFactory.updaterFor(item).update(item);
    }

    return this.items;
  }
}
