/** Runs a few tasks at a time, so that many pages do not wait for each other or fill the computer. */
export async function inParallel<Item, Result>(items: Item[], atOnce: number, run: (item: Item) => Promise<Result>) {
  const results: Result[] = [];
  const waiting = items.entries();
  const work = async () => {
    for (const [index, item] of waiting) results[index] = await run(item);
  };
  await Promise.all(Array.from({ length: atOnce }, work));
  return results;
}
