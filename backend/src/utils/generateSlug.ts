export const 

generateSlug = (data:String)=>{
    return data.toLocaleLowerCase().replace(/\s+/g, "-");
}