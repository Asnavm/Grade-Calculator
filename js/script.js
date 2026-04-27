function showResult()
{
    let eng =document.getElementById('eng').value;
    let mat =document.getElementById('mat').value;
    let ai =document.getElementById('ai').value;
    let cp =document.getElementById('cp').value;
    let ds =document.getElementById('ds').value;

    let total=parseFloat(eng)+parseFloat(mat)+parseFloat(ai)+parseFloat(cp)+parseFloat(ds)
    let percentage=(total*100)/500
    if(percentage>=90){
        document.getElementById('grade').innerHTML='A'
    }
    else if(percentage>=80){
        document.getElementById('grade').innerHTML='B'

    }
    else if(percentage>=70){
        document.getElementById('grade').innerHTML='C'
    }
    else if(percentage>=60){
        document.getElementById('grade').innerHTML='D'
    }
    else if(percentage>=50){
        document.getElementById('grade').innerHTML='E'
    }
    else{
        document.getElementById('grade').innerHTML='You failed'
    }

    document.getElementById('percentage').innerHTML=percentage

    document.getElementById('total').innerHTML=total
}