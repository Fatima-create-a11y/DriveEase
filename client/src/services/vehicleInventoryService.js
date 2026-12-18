
import { vehicles } from "../data/vehicles";

const STORAGE_KEY = "driveease_vehicle_inventory";

const defaultStatuses = [
  "Available",
  "Reserved",
  "Rented",
  "Maintenance",
];

// Check whether a particular colour can be booked.
export const isVehicleColorAvailable = (vehicle, colorName) => {
  if (!vehicle || vehicle.availability === "Rented") {
    return false;
  }

  if (vehicle.maintenanceAll) {
    return false;
  }

  const unavailableColors = vehicle.unavailableColors || [];
  const maintenanceColors = vehicle.maintenanceColors || [];

  return (
    !unavailableColors.includes(colorName) &&
    !maintenanceColors.includes(colorName)
  );
};

// Calculate the overall vehicle status from its restrictions.
const getUpdatedAvailability = (vehicle) => {
  if (vehicle.availability === "Rented") {
    return "Rented";
  }

  if (vehicle.maintenanceAll) {
    return "Maintenance";
  }

  const colors = vehicle.colors || [];

  if (colors.length === 0) {
    return vehicle.availability || "Available";
  }

  const unavailableColors = vehicle.unavailableColors || [];
  const maintenanceColors = vehicle.maintenanceColors || [];

  const allColorsUnavailable = colors.every(
    (color) =>
      unavailableColors.includes(color.name) ||
      maintenanceColors.includes(color.name)
  );

  if (!allColorsUnavailable) {
    return "Available";
  }

  const allColorsUnderMaintenance = colors.every(
    (color) => maintenanceColors.includes(color.name)
  );

  return allColorsUnderMaintenance ? "Maintenance" : "Reserved";
};

// GET ALL VEHICLES
export const getVehicles = () => {
  try {
    const savedVehicles = localStorage.getItem(STORAGE_KEY);

    if (savedVehicles) {
      return JSON.parse(savedVehicles).map((vehicle) => {
        const updatedVehicle = {
          ...vehicle,
          unavailableColors: vehicle.unavailableColors || [],
          maintenanceColors: vehicle.maintenanceColors || [],
          maintenanceAll:
            vehicle.maintenanceAll ??
            vehicle.availability === "Maintenance",
        };

        updatedVehicle.availability =
          getUpdatedAvailability(updatedVehicle);

        return updatedVehicle;
      });
    }
  } catch (error) {
    console.error("Could not read vehicle inventory:", error);
  }

  const initialVehicles = vehicles.map((vehicle) => {
    const initialVehicle = {
      ...vehicle,
      availability: defaultStatuses.includes(vehicle.availability)
        ? vehicle.availability
        : "Available",
      unavailableColors: [],
      maintenanceColors: [],
      maintenanceAll: vehicle.availability === "Maintenance",
    };

    initialVehicle.availability =
      getUpdatedAvailability(initialVehicle);

    return initialVehicle;
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVehicles));

  return initialVehicles;
};

// SAVE VEHICLES AND NOTIFY OTHER PAGES
export const saveVehicles = (vehicleList) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicleList));

  window.dispatchEvent(
    new Event("driveeaseInventoryUpdated")
  );
};

// ADD VEHICLE
export const addVehicle = (vehicle) => {
  const vehicleList = getVehicles();

  const newId =
    vehicleList.length > 0
      ? Math.max(
          ...vehicleList.map((item) => Number(item.id) || 0)
        ) + 1
      : 1;

  const newVehicle = {
    ...vehicle,
    id: newId,
    availability: defaultStatuses.includes(vehicle.availability)
      ? vehicle.availability
      : "Available",
    colors: vehicle.colors || [],
    unavailableColors: vehicle.unavailableColors || [],
    maintenanceColors: vehicle.maintenanceColors || [],
    maintenanceAll: vehicle.maintenanceAll || false,
  };

  newVehicle.availability = getUpdatedAvailability(newVehicle);

  const updatedList = [...vehicleList, newVehicle];

  saveVehicles(updatedList);

  return updatedList;
};

// UPDATE VEHICLE
export const updateVehicle = (id, updatedVehicle) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const updated = {
      ...vehicle,
      ...updatedVehicle,
      id: vehicle.id,
      unavailableColors:
        updatedVehicle.unavailableColors ??
        vehicle.unavailableColors ??
        [],
      maintenanceColors:
        updatedVehicle.maintenanceColors ??
        vehicle.maintenanceColors ??
        [],
      maintenanceAll:
        updatedVehicle.maintenanceAll ??
        vehicle.maintenanceAll ??
        false,
    };

    updated.availability = getUpdatedAvailability(updated);

    return updated;
  });

  saveVehicles(updatedList);

  return updatedList;
};

// DELETE VEHICLE
export const deleteVehicle = (id) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.filter(
    (vehicle) => String(vehicle.id) !== String(id)
  );

  saveVehicles(updatedList);

  return updatedList;
};

// RESERVE A VEHICLE COLOUR AFTER BOOKING
export const reserveVehicleColor = (id, colorName) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const unavailableColors = [
      ...new Set([
        ...(vehicle.unavailableColors || []),
        colorName,
      ]),
    ];

    const updatedVehicle = {
      ...vehicle,
      unavailableColors,
    };

    updatedVehicle.availability =
      getUpdatedAvailability(updatedVehicle);

    return updatedVehicle;
  });

  saveVehicles(updatedList);

  return updatedList;
};

// SEND AN ENTIRE VEHICLE FOR MAINTENANCE
export const setVehicleMaintenance = (id) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const updatedVehicle = {
      ...vehicle,
      maintenanceAll: true,
    };

    updatedVehicle.availability =
      getUpdatedAvailability(updatedVehicle);

    return updatedVehicle;
  });

  saveVehicles(updatedList);

  return updatedList;
};

// SEND ONE COLOUR FOR MAINTENANCE
export const setVehicleColorMaintenance = (id, colorName) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const maintenanceColors = [
      ...new Set([
        ...(vehicle.maintenanceColors || []),
        colorName,
      ]),
    ];

    const updatedVehicle = {
      ...vehicle,
      maintenanceColors,
    };

    updatedVehicle.availability =
      getUpdatedAvailability(updatedVehicle);

    return updatedVehicle;
  });

  saveVehicles(updatedList);

  return updatedList;
};

// COMPLETE MAINTENANCE FOR THE ENTIRE VEHICLE
export const clearVehicleMaintenance = (id) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const updatedVehicle = {
      ...vehicle,
      maintenanceAll: false,
      maintenanceColors: [],
    };

    updatedVehicle.availability =
      getUpdatedAvailability(updatedVehicle);

    return updatedVehicle;
  });

  saveVehicles(updatedList);

  return updatedList;
};

// COMPLETE MAINTENANCE FOR ONE COLOUR
export const clearVehicleColorMaintenance = (id, colorName) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const updatedVehicle = {
      ...vehicle,
      maintenanceColors: (vehicle.maintenanceColors || []).filter(
        (color) => color !== colorName
      ),
    };

    updatedVehicle.availability =
      getUpdatedAvailability(updatedVehicle);

    return updatedVehicle;
  });

  saveVehicles(updatedList);

  return updatedList;
};

// RELEASE A VEHICLE COLOUR AFTER A BOOKING IS COMPLETED OR CANCELLED
export const releaseVehicleColor = (id, colorName) => {
  const vehicleList = getVehicles();

  const updatedList = vehicleList.map((vehicle) => {
    if (String(vehicle.id) !== String(id)) {
      return vehicle;
    }

    const updatedVehicle = {
      ...vehicle,
      unavailableColors: (vehicle.unavailableColors || []).filter(
        (color) => color !== colorName
      ),
    };

    updatedVehicle.availability =
      getUpdatedAvailability(updatedVehicle);

    return updatedVehicle;
  });

  saveVehicles(updatedList);

  return updatedList;
};