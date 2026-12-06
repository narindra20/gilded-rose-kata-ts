import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class DegradingItemUpdater extends BaseItemUpdater {
  constructor(private readonly rate: number) {
    super();
  }

  protected updateQualityForTheDay(item: Item): void {
    this.degrade(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.degrade(item);
  }

  private degrade(item: Item): void {
    for (let step = 0; step < this.rate; step++) {
      this.decreaseQuality(item);
    }
  }
}
