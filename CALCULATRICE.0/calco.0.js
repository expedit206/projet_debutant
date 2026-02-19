/****************************condition**********************************
var b;
function condition(){ if((document.getElementById('answer').value!="")&&(document.getElementById('answer').value!="0")){
  b=1;
}else if(document.getElementById('answer').value="0"){b=2;}

if(document.getElementById('answer').value=""){b=3;}}
/***************************condition***********************************/
var b=false;
function on(){
  document.getElementById('answer').value="0";
  b=true;

}
function off(){
document.getElementById('answer').value="";
b=false;
}
function del(){
  if(b==false){
    document.getElementById('answer').value="";
  }else if((b==true)||(b!=true)&&(b!=false)){document.getElementById('answer').value="0"; b=true;}
}
 function un(){
  if(b==false){
    document.getElementById('answer').value=""; b=false;
  }else if(b==true){document.getElementById('answer').value="1"; b=2;}
  else if((b!=true)&&(b!=false)){
    document.getElementById('answer').value+="1";
  b=2;}
    }
 function deux(){
  if(b==false){
    document.getElementById('answer').value="";
  }else if(b==true){document.getElementById('answer').value="2"; b=2;}
  else if((b!=true)&&(b!=false)){
    document.getElementById('answer').value+="2";
   b=2;}}
function trois(){ if(b==false){
  document.getElementById('answer').value="";
}else if(b==true){document.getElementById('answer').value="3"; b=2;}
else if((b!=true)&&(b!=false)){
  document.getElementById('answer').value+="3";
 b=2;}}
function quatre(){if(b==false){
  document.getElementById('answer').value="";
}else if(b==true){document.getElementById('answer').value="4"; b=2;}
else if((b!=true)&&(b!=false)){
  document.getElementById('answer').value+="4";
 b=2;}}
      function cinq(){if(b==false){
        document.getElementById('answer').value="";
      }else if(b==true){document.getElementById('answer').value="5"; b=2;}
      else if((b!=true)&&(b!=false)){
        document.getElementById('answer').value+="5";
       b=2;}}
  function six(){if(b==false){
    document.getElementById('answer').value="";
  }else if(b==true){document.getElementById('answer').value="6"; b=t2;}
  else if((b!=true)&&(b!=false)){
    document.getElementById('answer').value+="6";
   b=2;}}
          function sept(){if(b==false){
            document.getElementById('answer').value="";
          }else if(b==true){document.getElementById('answer').value="7"; b=2;}
          else if((b!=true)&&(b!=false)){
            document.getElementById('answer').value+="7";
           b=2;}}
          function huit(){if(b==false){
            document.getElementById('answer').value="";
          }else if(b==true){document.getElementById('answer').value="8"; b=2;}
          else if((b!=true)&&(b!=false)){
            document.getElementById('answer').value+="8";
           b=2;}}
            function neuf(){if(b==false){
              document.getElementById('answer').value="";
            }else if(b==true){document.getElementById('answer').value="9"; b=2;}
            else if((b!=true)&&(b!=false)){
              document.getElementById('answer').value+="9";
             b=2;}}
              function zero(){if(b==false){
                document.getElementById('answer').value="";
              }else if(b==true){document.getElementById('answer').value="0"; b=2;}
              else if((b!=true)&&(b!=false)){
                document.getElementById('answer').value+="0";
               b=2;}}
                function point(){if(b==false){
                  document.getElementById('answer').value="";
                }else if(b==true){document.getElementById('answer').value="."; b=2;}
                else if((b!=true)&&(b!=false)){
                  document.getElementById('answer').value+=".";
                 b=2;}}
  function div(){if(b==false){
    document.getElementById('answer').value="";
  }else if(b==true){document.getElementById('answer').value+="/"; b=2;}
  else if((b!=true)&&(b!=false)){
    document.getElementById('answer').value+="/";
   b=2;}}
    function etoile(){if(b==false){
      document.getElementById('answer').value="";
    }else if(b==true){document.getElementById('answer').value+="*"; b=2;}
    else if((b!=true)&&(b!=false)){
      document.getElementById('answer').value+="*";
     b=2;}}
      function plus(){if(b==false){
        document.getElementById('answer').value="";
      }else if(b==true){document.getElementById('answer').value+="+"; b=2;}
      else if((b!=true)&&(b!=false)){
        document.getElementById('answer').value+="+";
       b=2;}}
        function moins(){if(b==false){
          document.getElementById('answer').value="";
        }else if(b==true){document.getElementById('answer').value+="-"; b=2;}
        else if((b!=true)&&(b!=false)){
          document.getElementById('answer').value+="-";
         b=2;}}