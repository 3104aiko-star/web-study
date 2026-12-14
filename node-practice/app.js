const userName = "佐藤";
const email = "";
const message = "見学について質問があります";

if (
  userName !== "" &&
  email !== "" &&
  message !== ""
) {
  console.log("送信できます");
} else {
  console.log("未入力の項目があります");
}