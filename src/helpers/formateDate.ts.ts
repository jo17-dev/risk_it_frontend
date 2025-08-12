/**
 * transform a Date object into a well formatted string
 * @param {Date} target
 * @returns {string}
 */
export const formateDate = (target: Date)=>{
    return target.toLocaleTimeString() + " - " + target.toLocaleDateString();
}