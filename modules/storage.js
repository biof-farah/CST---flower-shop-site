import { DataModule } from "./data_module.js";
import { displayUserName } from "./ui.js";

export const storeUniqueObject = (key, newObject) => {
  const existingData = JSON.parse(localStorage.getItem(key)) || [];
  const isDuplicate = existingData.some(
    (item) =>
      item.email === newObject.email || item.username === newObject.username
  );
  if (!isDuplicate) {
    existingData.push(newObject);
    DataModule.saveToLocalStorage(key, existingData);
    return true;
  }
  return false;
};
// export const getdata = (key, userloginInfo, user) => {
//   let userData = JSON.parse(localStorage.getItem(key)) || [];
//   let isExist = userData.some(
//     (item) =>
//       (item.username === userloginInfo.username) &
//       (item.password === userloginInfo.password)
//   );
//   if (isExist) {
//     let user_object = { username: userloginInfo.username };
//     displayUserName(user);
//     usernames("activeUser", user_object);
//     $("#mymodal").modal("hide");
//   } else {
//     alert("please check user name or password");
//   }
// };
