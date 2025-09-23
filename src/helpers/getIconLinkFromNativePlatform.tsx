
// trouve le lien du logo de de la platforme à patir de son nom
const getIconFromNatvicePlatform = (platform:string)=>{
    if(platform == "telegram"){
        return "/telegram-logo.png";
    }else if( platform == "kucoin"){
        return "/kucoin-logo.png";
    }else{
        return "/setting-logo.png";
    }
}

export default getIconFromNatvicePlatform;