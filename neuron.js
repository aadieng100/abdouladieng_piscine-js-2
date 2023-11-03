const neuron = (tab) => {
    let obj = {};
    tab.forEach(str => {
        let firstPart = (str.split(' - '))[0];
        let firstPart1 = ((firstPart.split(': '))[0]).toLowerCase();
        let fP1WithoutS = (firstPart1.slice(0, -1).toLowerCase());
        let firstPart2 = (firstPart.split(': '))[1];
        let fP2WithoutSign = (((firstPart2.split(/[^\w\s+]/gm))[0])).toLowerCase();
        let fP2WithoutSpace = fP2WithoutSign.replace(/ /g, '_');

        let answerPart1 = ((str.split(' - '))[1].split(': '))[0];
        let aP1WithS = (`${answerPart1}s`).toLowerCase();
        let response = ((str.split(' - '))[1].split(': '))[1];
        
        obj[firstPart1] = obj[firstPart1] || {};
        obj[firstPart1][fP2WithoutSpace] = obj[firstPart1][fP2WithoutSpace] || {};
        obj[firstPart1][fP2WithoutSpace][fP1WithoutS] = firstPart2;
        obj[firstPart1][fP2WithoutSpace][aP1WithS] = obj[firstPart1][fP2WithoutSpace][aP1WithS] || [];
        obj[firstPart1][fP2WithoutSpace][aP1WithS].push(response);
    });
    return obj;
};

