async function series(asyncFunctions) {
    const results = [];
  
    for (const asyncFn of asyncFunctions) {
      const result = await asyncFn();
      results.push(result);
    }
  
    return results;
  }