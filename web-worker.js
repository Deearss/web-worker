function tambahUang({ uangPlayer }) {
  let value = uangPlayer.value;

  if (value === 0) value++;
  else value *= 1.05;

  return value;
}

addEventListener("message", ({ data }) => {
  const perintah = data.perintah;
  const uangPlayer = data.uangPlayer;

  postMessage({
    pesan: `perintah untuk ${perintah}, selesai ✅`,
    uangPlayer: tambahUang({ uangPlayer }),
  });
});
