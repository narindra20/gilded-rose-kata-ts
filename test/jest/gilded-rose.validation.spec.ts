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

  it('rejects an item without a name', () => {
    expect(() => new GildedRose([new Item('', 1, 1)])).toThrow('Item at position 0 must have a name.');
    expect(() => new GildedRose([new Item(undefined, 1, 1)])).toThrow('Item at position 0 must have a name.');
  });
});
