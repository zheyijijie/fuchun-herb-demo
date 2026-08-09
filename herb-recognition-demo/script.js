const video = document.getElementById("camera");
const openCamera = document.getElementById("openCamera");
const identify = document.getElementById("identify");
const statusEl = document.getElementById("status");
const result = document.getElementById("result");
const herbName = document.getElementById("herbName");
const herbDesc = document.getElementById("herbDesc");
const task = document.getElementById("task");
const points = document.getElementById("points");
const cardName = document.getElementById("cardName");
const card3d = document.getElementById("card3d");

const herbs = [
  {
    name: "艾草",
    desc: "气味温和清苦，适合转化为本草香囊、艾草手作和节令康养体验。",
    task: "节庆任务：制作本草香囊",
    points: "+20 绿色积分"
  },
  {
    name: "薄荷",
    desc: "香气清凉，可用于本草茶饮、香包调配和夏季康养科普。",
    task: "节庆任务：调配一杯本草茶",
    points: "+15 绿色积分"
  },
  {
    name: "陈皮",
    desc: "具有鲜明气味记忆，适合进入茶饮市集、气味辨识和康养伴手礼。",
    task: "节庆任务：完成本草气味辨识",
    points: "+15 绿色积分"
  },
  {
    name: "金银花",
    desc: "花形辨识度较高，可用于本草图鉴、清香茶饮和亲子科普卡片。",
    task: "节庆任务：收集一张本草图鉴",
    points: "+10 绿色积分"
  }
];

let stream;
let idx = 0;

openCamera.addEventListener("click", async () => {
  if (!navigator.mediaDevices?.getUserMedia) {
    statusEl.textContent = "当前浏览器不支持摄像头调用，请换用新版 Chrome、Edge 或 Safari。";
    return;
  }

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" } },
      audio: false
    });
    video.srcObject = stream;
    statusEl.textContent = "摄像头已开启，请对准草药或本草任务卡";
    identify.disabled = false;
  } catch (err) {
    statusEl.textContent = "摄像头未能打开：请允许摄像头权限，并使用 https 或 localhost 访问。";
  }
});

identify.addEventListener("click", () => {
  statusEl.textContent = "识别中...";
  identify.disabled = true;
  result.hidden = true;

  setTimeout(() => {
    const herb = herbs[idx % herbs.length];
    idx += 1;

    herbName.textContent = herb.name;
    herbDesc.textContent = herb.desc;
    task.textContent = herb.task;
    points.textContent = herb.points;
    cardName.textContent = herb.name;

    card3d.classList.remove("pulse");
    void card3d.offsetWidth;
    card3d.classList.add("pulse");

    result.hidden = false;
    statusEl.textContent = `已识别：${herb.name}`;
    identify.disabled = false;
  }, 900);
});

window.addEventListener("pagehide", () => {
  stream?.getTracks().forEach((track) => track.stop());
});
