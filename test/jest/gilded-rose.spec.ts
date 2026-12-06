import { Item, GildedRose } from '@/gilded-rose';

const NORMAL = '+5 Dexterity Vest';
const BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED = 'Conjured Mana Cake';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const gildedRose = new GildedRose([new Item(name, sellIn, quality)]);
  return gildedRose.updateQuality()[0];
}

describe('Gilded Rose characterization', () => {
  describe('normal items', () => {
    it('loses 1 quality before expiry', () => {
      const item = updateOnce(NORMAL, 10, 20);
      expect(item.sellIn).toBe(9);
      expect(item.quality).toBe(19);
    });

    it('loses 2 quality once expired', () => {
      const item = updateOnce(NORMAL, 0, 20);
      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(18);
    });

    it('never has a negative quality', () => {
      expect(updateOnce(NORMAL, 10, 0).quality).toBe(0);
      expect(updateOnce(NORMAL, 0, 1).quality).toBe(0);
    });
  });

  describe('Aged Brie', () => {
    it('gains 1 quality before expiry', () => {
      expect(updateOnce(BRIE, 10, 20).quality).toBe(21);
    });

    it('gains 2 quality once expired', () => {
      expect(updateOnce(BRIE, 0, 20).quality).toBe(22);
    });

    it('never exceeds 50 quality', () => {
      expect(updateOnce(BRIE, 10, 50).quality).toBe(50);
      expect(updateOnce(BRIE, 0, 49).quality).toBe(50);
    });

    it('reaches 50 but never more when expired', () => {
      expect(updateOnce(BRIE, 0, 48).quality).toBe(50);
    });
  });

  describe('Sulfuras', () => {
    it('never changes', () => {
      const item = updateOnce(SULFURAS, 10, 80);
      expect(item.sellIn).toBe(10);
      expect(item.quality).toBe(80);
    });
  });

  describe('Backstage passes', () => {
    it('gains 1 with more than 10 days left', () => {
      expect(updateOnce(BACKSTAGE, 11, 20).quality).toBe(21);
    });

    it('gains 2 between 10 and 6 days left', () => {
      expect(updateOnce(BACKSTAGE, 10, 20).quality).toBe(22);
      expect(updateOnce(BACKSTAGE, 6, 20).quality).toBe(22);
    });

    it('gains 3 between 5 and 1 days left', () => {
      expect(updateOnce(BACKSTAGE, 5, 20).quality).toBe(23);
      expect(updateOnce(BACKSTAGE, 1, 20).quality).toBe(23);
    });

    it('is worthless after the concert', () => {
      expect(updateOnce(BACKSTAGE, 0, 20).quality).toBe(0);
    });

    it('never exceeds 50 quality', () => {
      expect(updateOnce(BACKSTAGE, 5, 49).quality).toBe(50);
      expect(updateOnce(BACKSTAGE, 10, 49).quality).toBe(50);
    });
  });

  describe('Conjured items', () => {
    it('loses 2 quality per day', () => {
      const item = updateOnce(CONJURED, 3, 6);
      expect(item.sellIn).toBe(2);
      expect(item.quality).toBe(4);
    });

    it('loses 4 quality once expired', () => {
      const item = updateOnce(CONJURED, 0, 10);
      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(6);
    });

    it('never has a negative quality', () => {
      expect(updateOnce(CONJURED, 3, 1).quality).toBe(0);
      expect(updateOnce(CONJURED, 0, 3).quality).toBe(0);
    });

    it('applies to any item whose name starts with Conjured', () => {
      expect(updateOnce('Conjured Healing Potion', 5, 10).quality).toBe(8);
    });
  });
});