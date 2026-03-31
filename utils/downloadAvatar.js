import html2canvas from "html2canvas";

export async function downloadAvatar(element, fileName = "cartoon-avatar") {
  if (!element) return;

  const canvas = await html2canvas(element, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
  });

  const image = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.download = `${fileName.replace(/\s+/g, "-").toLowerCase() || "avatar"}.png`;
  link.href = image;
  link.click();
}
