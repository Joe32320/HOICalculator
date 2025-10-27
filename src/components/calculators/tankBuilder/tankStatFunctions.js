

export function GetSoftAttack(currentTank){
    
    const sum = Object.entries(currentTank).map(t => {
        return t[1]?.add_stats?.soft_attack ? t[1]?.add_stats?.soft_attack : 0;
    }).reduce((partialSum, a) => partialSum + a, 0);

    const m = Object.entries(currentTank).map(t => {
        return t[1]?.multiply_stats?.soft_attack ? t[1]?.multiply_stats?.soft_attack : 0;
    }).reduce((partialSum, a) => partialSum + a, 0);

    return sum * (1 + m);
}

export function GetHardAttack(currentTank){
    
    const sum = Object.entries(currentTank).map(t => {
        return t[1]?.add_stats?.hard_attack ? t[1]?.add_stats?.hard_attack : 0;
    }).reduce((partialSum, a) => partialSum + a, 0);

    const m = Object.entries(currentTank).map(t => {
        return t[1]?.multiply_stats?.hard_attack ? t[1]?.multiply_stats?.hard_attack : 0;
    }).reduce((partialSum, a) => partialSum + a, 0);

    return sum * (1 + m);
}


export function GetArmour(currentTank){

    const sum = (currentTank?.tankChassis?.armor_value ? currentTank?.tankChassis?.armor_value   : 0) + Object.entries(currentTank).map(t => {
        return t[0] !== 'tankChassis' ?
         (t[1]?.add_stats?.armor_value ? t[1]?.add_stats?.armor_value : 0) : 0
    }).reduce((partialSum, a) => partialSum + a, 0)

    const m = Object.entries(currentTank).map(t => {
        return t[0] !== 'tankChassis' ?
         (t[1]?.armor_value ? t[1]?.armor_value : (t[1]?.multiply_stats?.armor_value ? t[1]?.multiply_stats?.armor_value : 0))
         
         : 0;
    }).reduce((partialSum, a) => partialSum + a, 0);

    
    return sum * (1 + m);
}

export function GetPiercing(currentTank){
    const sum = 
         Object.entries(currentTank).map(t => {
            return t[1]?.ap_attack ? t[1]?.ap_attack : (t[1]?.add_stats?.ap_attack ? t[1]?.add_stats?.ap_attack : 0);
        }).reduce((partialSum, a) => partialSum + a, 0)

        

    const m = Object.entries(currentTank).map(t => {
        return (t[1]?.multiply_stats?.ap_attack ? t[1]?.multiply_stats?.ap_attack : 0);
    }).reduce((partialSum, a) => partialSum + a, 0)
    console.log(sum,m)
    return sum * (1 + m);
}