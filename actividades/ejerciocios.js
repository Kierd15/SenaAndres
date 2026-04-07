function prIva() {
    n1=parseInt(document.getElementById("compra"))
    n2=parseInt(document.getElementById("valIva"))
    multiplicacion=n1*n2/100
    iva=multiplicacion+n1

    document.getElementById("resultadoIva").value=iva

    textoo=document.getElementById("resulIva").textContent

    document.getElementById("resulIva").textContent=textoo+iva
}