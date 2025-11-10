function dark() {
    var element = document.body;
    element.classList.toggle("dark");

      if (element.classList.contains("dark")) {
    localStorage.setItem("dark-mode", "true");
  } else {
    localStorage.setItem("dark-mode", "false");
  }
}

// Quando a página carregar, aplica o modo salvo
window.onload = function() {
  var element = document.body;
  var darkMode = localStorage.getItem("dark-mode");

  if (darkMode === "true") {
    element.classList.add("dark");
    // Marca o switch como ativo (caso tenha um checkbox)
    document.querySelector('input[type="checkbox"].dark').checked = true;
  }
};

  function mascara_telefone ()
  {
     //limitador
   var tel = document.getElementById("telefone").value
      console.log(tel)
    tel=tel.slice(0,14)
      console.log(tel)
    document.getElementById("telefone").value=tel
tel=document.getElementById("telefone").value.slice(0,10)
      console.log(tel)
     
      //máscara
      var tel_formatado = document.getElementById("telefone").value
      if (tel_formatado[0]!="(")
      {
          if(tel_formatado[0]!=undefined)
          {
              document.getElementById("telefone").value="("+tel_formatado[0];
          }
      }

      if (tel_formatado[3]!=")")
      {
          if(tel_formatado[3]!=undefined)
          {
              document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
          }
      }

      if (tel_formatado[9]!="-")
      {
          if(tel_formatado[9]!=undefined)
          {
              document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
          }
      }
  }


window.addEventListener("load", function() {
  const textElement = document.querySelector(".write",".write>span");
  const fullText = textElement.innerHTML.trim();
  textElement.innerHTML = "";

  const cursor = document.createElement("span");
  cursor.classList.add("cursor");
  cursor.innerHTML = "|";
  textElement.parentNode.insertBefore(cursor, textElement.nextSibling);

  let i = 0;
  let deleting = false;

  function typeWriter() {
    if (!deleting && i < fullText.length) {

      if (fullText[i] === "<") {
        const tagEnd = fullText.indexOf(">", i);
        if (tagEnd === -1) return;
        textElement.innerHTML += fullText.slice(i, tagEnd + 1);
        i = tagEnd + 1;
      } else {
        textElement.innerHTML += fullText[i];
        i++;
      }
      setTimeout(typeWriter, 40);
    } 
    else if (!deleting && i === fullText.length) {
      cursor.classList.add("blink");
      setTimeout(() => {
        deleting = true;
        cursor.classList.remove("blink");
        setTimeout(typeWriter, 1000);
      }, 1500);
    } 
    else if (deleting && i > 0) {
      if (fullText[i - 1] === ">") {
        const tagStart = fullText.lastIndexOf("<", i - 1);
        if (tagStart !== -1) {
          i = tagStart;
          textElement.innerHTML = fullText.slice(0, i);
        }
      } else {
        i--;
        textElement.innerHTML = fullText.slice(0, i);
      }
      setTimeout(typeWriter, 20)
    } 
    else if (deleting && i === 0) {
      deleting = false;
      setTimeout(typeWriter, 500);
    }
  }

  typeWriter();
});