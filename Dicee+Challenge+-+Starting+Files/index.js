var rn1=Math.floor(Math.random()*6)+1;
var rn2=Math.floor(Math.random()*6)+1;
var rand_img1="dice"+rn1+".png";
var rand_img2="dice"+rn2+".png";
var s1="images/"+rand_img1;
var s2="images/"+rand_img2;
var image1=document.querySelectorAll("img")[0];
image1.setAttribute("src",s1);
var image2=document.querySelectorAll("img")[1];
image2.setAttribute("src",s2);
if(rn1>rn2)
{
    document.querySelector("h1").innerHTML="Player 1 wins";
}
else if(rn2>rn1)
{
    document.querySelector("h1").innerHTML="Player 2 wins";
}
else{
    document.querySelector("h1").innerHTML="Draw";
}