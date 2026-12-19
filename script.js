//your JS code here. If required.
const outputDiv = document.getElementById("output");

function manipulateArray() {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve([1, 2, 3, 4]);
		}, 3000);
	});
}

manipulateArray()
	.then((arr) => {
		return new Promise((resolve) => {
			setTimeout(() => {
				const evens = arr.filter((num) => num % 2 === 0);
				outputDiv.textContent = evens.join(",");
				resolve(evens);
			}, 1000);
		});
	})
	.then((evens) => {
		return new Promise((resolve) => {
			setTimeout(() => {
				const doubled = evens.map((num) => num * 2);
				outputDiv.textContent = doubled.join(",");
				resolve(doubled);
			}, 2000);
		});
	});