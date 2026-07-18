const worker = new Worker("web-worker.js");
worker.addEventListener("message", ({ data }) => {
  console.log(`Money : ${data.uangPlayer}`);

  uangSekarang.value = data.uangPlayer;
  const uangPlayer = data.uangPlayer;

  document.getElementById(`uang`).innerText = Math.round(uangPlayer);
});

const uangSekarang = { value: 0 };

function mulaiBertani() {
  console.log(`Start Log!`);

  setInterval(() => {
    // if (+document.getElementById(`uang`).innerText > 10) return;

    worker.postMessage({
      perintah: "mulai bertani",
      uangPlayer: uangSekarang,
    });
  }, 100);

  console.log(`Finish Log!`);
}
