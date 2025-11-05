import { defineStore } from "pinia";
import { ref } from "vue";

export const usePersonalInfoStore = defineStore("personalInfoStore", () => {
  var firstName = ref("");
  var lastName = ref("");

  function isPopulated(): boolean {
    return (
      firstName !== null &&
      firstName.value.length > 0 &&
      lastName !== null &&
      lastName.value.length > 0
    );
  }

  return { firstName, lastName, isPopulated };
});
