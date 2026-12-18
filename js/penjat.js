/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
 
            var paraules = "";
            var vidas = 7;
            var letras = "";
            function comprovar() {
            var lletra = document.getElementById("letra").value;
            switch(lletra) {
                case "á":
                case "à":
                    lletra = "a";
                    break;
                case "é":
                case "è":
                    lletra = "e";
                    break;
                case "í":
                    lletra = "i";
                    break; 
                case "ó":
                case "ò":
                    lletra = "o";
                    break;
                case "ú":
                    lletra = "u";
                    break;
               default:
                    break;
               //Tot això posa 7 vides, crea la variant de lletra, que és per a ses lletres que poses, 
               // i es break converteix ses vocals accentuades en vocals normals a s’hora de posar ses 
               // lletres a paraula i a lletra.
            }
            
            // window.alert(lletra);
             if  ( (lletra >= "a") && (lletra <= "m" ) || (lletra === "ç") ) {
              document.getElementById("miau").play(); 
              document.getElementById("disfraz3").hidden = true;
              document.getElementById("disfraz2").hidden = false;
              document.getElementById("disfraz1").hidden = true;
              alert("Correcto");
              paraules = paraules + lletra + " ";
            document.getElementById("paraules").innerHTML = paraules; 
            } else  if  ( (lletra >= "n") && (lletra <= "z" ) || (lletra === "ñ") ) {
                document.getElementById("boom").play();
                 document.getElementById("disfraz3").hidden = true;
                 document.getElementById("disfraz2").hidden = true;
              document.getElementById("disfraz1").hidden = false;
              alert("Incorrecto");
              letras = letras + lletra + " ";
            document.getElementById("letras").innerHTML = letras; 
            vidas= vidas - 1;
            mostrarImg();
            document.getElementById("vidas").innerHTML = vidas;
            //Tot això el que fa es que si la lletra esta entre a i n es correcta i entre n i
            // z incorrecta tambe agregant la ñ i ç.
          }
      
          if (vidas <=0 ) {
              document.getElementById("cat").play();
               document.getElementById("bell3").play();
            alert("Has perdido");
            }
          else if (paraules.length>=14){
              document.getElementById("cheer").play();
            alert("Has ganado");
             }
             //Això el que fa es quan les vidas arriban a 0 posa has perdut i si i hi ha 7 lletras 
             //en correcte has guanyat "el 14 es que tambe es agrega els espais".
        }
                   
            
            function mostrarImg() {
            if (vidas === 0) {
            document.getElementById("foto0").hidden = false;  
            document.getElementById("foto1").hidden = true;
            }
            if (vidas === 1) {
            document.getElementById("foto1").hidden = false; 
            document.getElementById("foto2").hidden = true;

            }
            if (vidas === 2) {
            document.getElementById("foto2").hidden = false; 
            document.getElementById("foto3").hidden = true;

            }
            if (vidas === 3) {
            document.getElementById("foto3").hidden = false; 
            document.getElementById("foto4").hidden = true;

            }
            if (vidas === 4) {
            document.getElementById("foto4").hidden = false;  
            document.getElementById("foto5").hidden = true;

            }
            if (vidas === 5) {
            document.getElementById("foto5").hidden = false;
            document.getElementById("foto6").hidden = true;

            }
            if (vidas === 6) {
            document.getElementById("foto6").hidden = false; 
            
            }
        }
            //Tot aixo el que fa es que depen de la vida que te el usuari es mostrara una imatge o altra.
            
            function AmagaImg() {
 document.getElementById("foto0").hidden = true;
 document.getElementById("foto1").hidden = true;
 document.getElementById("foto2").hidden = true;
 document.getElementById("foto3").hidden = true;
 document.getElementById("foto4").hidden = true;
 document.getElementById("foto5").hidden = true;
 document.getElementById("foto6").hidden = true;
 document.getElementById("disfraz2").hidden = true;
 document.getElementById("disfraz1").hidden = true;
            }
           //Tot aixó el que fa esque quan es carrega la pagina totes casi totes les imatges es oculten. 
          