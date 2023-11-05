async function all(obj){
    
    const keys = Object.keys(obj);
    const resolvedObj = {};
  
    for (const key of keys) {
      resolvedObj[key] = await obj[key];
    }
  
    return resolvedObj;
}