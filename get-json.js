const getJSON = (path, params) => {
    let param = new URLSearchParams(params)
    path += '?' + param 

   return fetch(path)
        .then((response) => {
            if (!response.ok) {
                throw new Error(response.statusText);
            }
            return response.json();
        })
        .then(response => {
            if (response.error) throw new Error(response.error)
            return response.data; // Retourner les données dans un objet
        })
};