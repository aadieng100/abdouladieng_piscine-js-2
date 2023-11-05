const queryServers = (serverName, q) => {
    let params = new URLSearchParams(q);
    let firstUrl = `/${serverName}?q=${params.toString()}`;
    firstUrl[firstUrl.length - 1] === '=' ? firstUrl = firstUrl.slice(0, firstUrl.length - 1) : firstUrl
    let secondUrl = `/${serverName}_backup?q=${params.toString()}`;
    secondUrl[secondUrl.length - 1] === '=' ? secondUrl = secondUrl.slice(0, secondUrl.length - 1) : secondUrl
    return Promise.race([getJSON(firstUrl), getJSON(secondUrl)]);
};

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
                    throw response;
                }
                return response;
            }),
        Promise.race([imagePromise, timeoutPromise])
            .then(response => {
                if (response instanceof Error) {
                    throw response;
                }
                return response;
            }),
        Promise.race([videoPromise, timeoutPromise])
            .then(response => {
                if (response instanceof Error) {
                    throw response;
                }
                return response;
            })
    ]).then(([web, image, video]) => {
        return { web, image, video };
    });
};

