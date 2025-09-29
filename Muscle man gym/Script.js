function sendMessage(){
  const name = document.getElementById("name").value;
  const result = document.getElementById("result");
  result.innerText = `شكرًا ${name}! تم استلام رسالتك.`;
  result.scrollIntoView({behavior: 'smooth', block: 'center'});
  return false; 
}
