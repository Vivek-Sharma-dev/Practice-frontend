const inp = document.querySelector("#inp");
let count = document.createElement("p");
document.body.append(count);
inp?.addEventListener("input", () => {
    const length = inp.value.length;
    if (count) {
        count.innerText = length.toString();
    }
});
export {};
//# sourceMappingURL=index.js.map