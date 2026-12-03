export function getTotalReferences(plants){
return   plants.length
}

export function getTotalQuantity(plants){
    let totalQantity = plants.reduce((acc,cur)=>{
        return acc+cur.quantity
    },0)
    return totalQantity
}


export function getTotalValue(plants){
    let total = plants.reduce((acc,cur)=>{
        return acc + (cur.price * cur.quantity)
    },0)
    return total
}