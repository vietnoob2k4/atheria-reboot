// Stub pets module (characters/pets intentionally excluded for reboot).
export const PETS = Object.freeze({});

export function normalizePets(data) {
  return {
    pets: Array.isArray(data?.pets) ? data.pets : [],
    pet: null
  };
}

export function updatePet() {}
