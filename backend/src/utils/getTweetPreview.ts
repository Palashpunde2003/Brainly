export const getTweetPreview = (url: string) => {
    const regex =
        /(?:twitter\.com|x\.com)\/(?:#!\/)?(\w+)\/status(?:es)?\/(\d+)/;

    const match = url.match(regex);

    const username = match?.[1];
    const tweetId = match?.[2];

    if (!tweetId) {
        throw new Error("Invalid Twitter/X URL");
    }

    return {
        type: "tweet",
        url: url,
        tweetId: tweetId,
        username: username,
        title: `Tweet by @${username}`,
        description: "View tweet on X",
        thumbnail: null,
        embedUrl: `https://platform.twitter.com/embed/Tweet.html?id=${tweetId}`,
    };
};
