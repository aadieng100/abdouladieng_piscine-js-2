const queryServers = (serverName, q) => {
    let params = new URLSearchParams(q);
    let firstUrl = `/${serverName}?q=${params.toString()}`;
    firstUrl[firstUrl.length - 1] === '=' ? firstUrl = firstUrl.slice(0, firstUrl.length - 1) : firstUrl
    let secondUrl = `/${serverName}_backup?q=${params.toString()}`;
    secondUrl[secondUrl.length - 1] === '=' ? secondUrl = secondUrl.slice(0, secondUrl.length - 1) : secondUrl
    return Promise.race([getJSON(firstUrl), getJSON(secondUrl)]);
};

// const gougleSearch = (q) => {
//     let web = queryServers("web", q)
//     web.then(response => {
//         return response.json()
//     })
//     web.then(result => {
//         return result.web
//     })
//     let image = queryServers("image", q)
//     image.then(response => {
//         return response.json()
//     })
//     image.then(result => {
//         return result.image
//     })
//     let video = queryServers("video", q)
//     video.then(response => {
//         return response.json()
//     })
//     video.then(result => {
//         return result.video
//     })
//     new Promise((_, reject) => {
//         setTimeout(() => {
//             reject(new Error('timeout'))
//         }, 80)
//     })
// }

const gougleSearch = (q) => {
    const webPromise = queryServers("web", q);
    const imagePromise = queryServers("image", q);
    const videoPromise = queryServers("video", q);

    const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error('timeout'));
        }, 80);
    });

    return Promise.all([
        Promise.race([webPromise, timeoutPromise])
            .then(response => {
                if (response instanceof Error) {
                    throw response; // Propager l'erreur de timeout
                }
                return response;
            })
            .catch(error => {
                throw error; // Propager l'erreur à l'appelant
            }),
        Promise.race([imagePromise, timeoutPromise])
            .then(response => {
                if (response instanceof Error) {
                    throw response; // Propager l'erreur de timeout
                }
                return response;
            })
            .catch(error => {
                throw error; // Propager l'erreur à l'appelant
            }),
        Promise.race([videoPromise, timeoutPromise])
            .then(response => {
                if (response instanceof Error) {
                    throw response; // Propager l'erreur de timeout
                }
                return response;
            })
            .catch(error => {
                throw error; // Propager l'erreur à l'appelant
            })
    ]).then(([web, image, video]) => {
        return { web, image, video };
    });
};

