
// trouve le lien du logo de de la platforme à patir de son nom
const getIconFromNatvicePlatform = (platform:string)=>{
    if(platform == "telegram"){
        return "https://cdn.pixabay.com/photo/2021/12/27/10/50/telegram-6896827_1280.png";
    }else if( platform == "kucoin"){
        return "https://assets.staticimg.com/cms/media/3gfl2DgVUqjJ8FnkC7QxhvPmXmPgpt42FrAqklVMr.png";
    }else{
        return "";
    }
}

export default getIconFromNatvicePlatform;