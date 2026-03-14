const inp = document.querySelector("#inp");
let timer;
const searchQuery = (event) => {
    clearTimeout(timer);
    if ((event === null || event === void 0 ? void 0 : event.value.trim()) === "")
        return;
    timer = setTimeout(() => {
        console.log(event === null || event === void 0 ? void 0 : event.value);
    }, 500);
};
inp === null || inp === void 0 ? void 0 : inp.addEventListener("input", () => {
    searchQuery(inp);
});
export {};
//# sourceMappingURL=index.js.map