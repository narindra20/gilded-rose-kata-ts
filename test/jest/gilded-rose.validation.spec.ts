import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose validation', () => {
  it('rejects a list containing something else than an Item', () => {
    const items = [new Item('Aged Brie', 1, 1), null] as unknown as Item[];

    expect(() => new GildedRose(items)).toThrow(TypeError);
  });

  it('names the position and the type found in the error message', () => {
    const items = [new Item('Aged Brie', 1, 1), 'Aged Brie'] as unknown as Item[];

    expect(() => new GildedRose(items)).toThrow('Item expected at position 1, string given.');
  });

  it('accepts an empty list', () => {
    expect(new GildedRose([]).updateQuality()).toEqual([]);
  });
});
