const company = "しん事業所";
const greeting = "しん事業所へようこそ！"

console.log(company);
console.log(greeting);

const button = document.querySelector("#myButton");
const message = document.querySelector("#message"); 

button.addEventListener("click", function() {message.hidden = !message.hidden;});

const changeButton = document.querySelector("#changeButton");
const changeText = document.querySelector("#changeText");

changeButton.addEventListener("click", function() {
    changeText.textContent = "私たちの想いを未来につなぐ";
    changeText.classList.toggle("highlight");
});

const services = ["Web開発", "モバイルアプリ開発", "UI/UXデザイン", "クラウドソリューション"];
for (let i = 0; i < services.length; i++) {
    console.log(services[i]);
}

const companyInfo = {
    name: "しん事業所",
    location: "奈良県",
    business: "web開発",
}
console.log(companyInfo.name);
console.log(companyInfo.location);
console.log(companyInfo.business);
companyInfo.location = "大阪府";
console.log(companyInfo.location);

const serviceDetails = [
    { name: "Web開発", description: "現代的なWebサイトの開発" },
    { name: "モバイルアプリ開発", description: "スマートフォン用アプリの開発" },
    { name: "UI/UXデザイン", description: "ユーザーインターフェースと体験の設計" },
    { name: "クラウドソリューション", description: "クラウド基盤を活用したソリューションの提供" }
];
for (let i = 0; i < serviceDetails.length; i++) {
    console.log(serviceDetails[i].name);
    console.log(serviceDetails[i].description);
}
const serviceListElement = document.querySelector("#serviceList");
for(const service of serviceDetails) {
    const newItem = document.createElement("li");
    newItem.textContent = service.name + ": " + service.description;
    serviceListElement.append(newItem);
}
const menuButton = document.querySelector("#menuButton");
const navigation = document.querySelector("#navigation");
menuButton.addEventListener("click", function() {
   navigation.classList.toggle("active");
});

