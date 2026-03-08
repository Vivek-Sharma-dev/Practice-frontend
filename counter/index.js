const decrement = document.querySelector("#decrement");
const reset = document.querySelector("#reset");
const increment = document.querySelector("#increment");
const count = document.querySelector("#count");
const getCount = () => Number(count?.innerText);
const updateCount = (value) => {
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
export {};
//# sourceMappingURL=index.js.map