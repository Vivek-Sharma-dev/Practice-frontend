const decrement = document.querySelector<HTMLButtonElement>("#decrement");
const reset = document.querySelector<HTMLButtonElement>("#reset");
const increment = document.querySelector<HTMLButtonElement>("#increment");
const count = document.querySelector<HTMLHeadingElement>("#count");

const getCount = (): number => Number(count?.innerText);
const updateCount = (value: number) => {
  if (count) {
    count.innerText = value.toString();
  }
};
increment?.addEventListener("click", () => {
  updateCount(getCount() + 1);
});
decrement?.addEventListener("click", () => {
  let current = getCount();
  updateCount(current > 0 ? current - 1 : 0);
});
reset?.addEventListener("click", () => {
  updateCount(0);
});
