export const getElement =() =>{
    const item = localStorage.getItem("Appointment");
    if(item){
        const originalItem = JSON.parse(item);
        return originalItem;
    }
    return []
}

export const setElement = (id) =>{
    const currentItem = getElement();
    currentItem.push(id);

    const finalItem = JSON.stringify(currentItem);
    localStorage.setItem("Appointment", finalItem);
}

export const removeElement = (id) => {
  const items = getElement().filter(item => item !== id);
  localStorage.setItem("Appointment", JSON.stringify(items));
};