// Dar es Salaam location hierarchy
export const locationHierarchy = {
  city: "Dar es Salaam",
  districts: {
    kinondoni: {
      name: "Kinondoni",
      areas: ["Sinza", "Oysterbay", "Msasani", "Mbezi", "Kawe"],
    },
    ilala: {
      name: "Ilala",
      areas: ["Kimara", "Ilala CBD", "Makuburi", "Chalinze", "Mzirima"],
    },
    temeke: {
      name: "Temeke",
      areas: ["Temeke CBD", "Chalinze", "Mbagala"],
    },
    ubungo: {
      name: "Ubungo",
      areas: ["Ubungo CBD", "Mlandizi", "Ndola"],
    },
    kigamboni: {
      name: "Kigamboni",
      areas: ["Kigamboni CBD", "Mjimwema", "Kibaha"],
    },
  },
};

export const getAllDistricts = () => {
  return Object.entries(locationHierarchy.districts).map(([key, district]) => ({
    id: key,
    name: district.name,
  }));
};

export const getAreasByDistrict = (districtId: string) => {
  const district = locationHierarchy.districts[districtId as keyof typeof locationHierarchy.districts];
  return district ? district.areas : [];
};
