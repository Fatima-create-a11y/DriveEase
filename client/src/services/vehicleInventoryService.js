
import { vehicles } from "../data/vehicles";

const STORAGE_KEY = "driveease_vehicle_inventory";

const defaultStatuses = [
  "Available",
  "Reserved",
  "Rented",
  "Maintenance",
];

export const getVehicles = () => {
  const savedVehicles = localStorage.getItem(STORAGE_KEY);

  if (savedVehicles) {
    return JSON.parse(savedVehicles);
  }

  const initialVehicles = vehicles.map((vehicle) => ({
    ...vehicle,
    availability: defaultStatuses.includes(vehicle.availability)
      ? vehicle.availability
      : "Available",
  }));

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVehicles));

  return initialVehicles;
};

export const saveVehicles = (vehicleList) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicleList));
};

export const addVehicle = (vehicle) => {
  const vehicleList = getVehicles();

  const newId =
    vehicleList.length > 0
      ? Math.max(...vehicleList.map((item) => Number(item.id))) + 1
      : 1;

  const newVehicle = {
    ...vehicle,
    id: newId,
    availability: defaultStatuses.includes(vehicle.availability)
      ? vehicle.availability
      : "Available",
  };

  const updatedList = [...vehicleList, newVehicle];

  saveVehicles(updatedList);

  return updatedList;
};

export const updateVehicle = (id, updatedVehicle) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) =>
    vehicle.id === id
      ? {
          ...vehicle,
          ...updatedVehicle,
          id: vehicle.id,
          availability: defaultStatuses.includes(updatedVehicle.availability)
            ? updatedVehicle.availability
            : vehicle.availability,
        }
      : vehicle
  );

  saveVehicles(updatedList);

  return updatedList;
};

export const deleteVehicle = (id) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.filter(
    (vehicle) => vehicle.id !== id
  );

  saveVehicles(updatedList);

  return updatedList;
};
