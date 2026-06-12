
console.log("페이지 한번 실행됨!");
let 메인상품들div태그 = document.getElementById('메인상품들');

axios.get("https://dummyjson.com/products")
.then(function(응답){
  console.log(응답);
  let 상품배열 = 응답.data.products;
  console.log(상품배열);
  메인상품들div태그.innerHTML  = '';
  for(상품 of 상품배열){
    if(상품.id >= 5){
      //반복을 종료한다. 반복멈춤
      break;
    }
  메인상품들div태그.innerHTML += `
    <div class="상품한개">
    <img src="${상품.thumbnail}" alt="11">
    <p>${상품.title}</p>
    <p>${상품.price}</p>
    </div> 
    `;
  }
});




















