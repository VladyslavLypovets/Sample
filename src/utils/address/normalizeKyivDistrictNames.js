export function normalizeKyivDistrictNames(address) {
    const kyivDistricts = [
        {
            "id": 1,
            "name_genitive": "святошинському",
            "name_adjective": "святошинський"
        },
        {
            "id": 2,
            "name_genitive": "солом'янському",
            "name_adjective": "солом'янський"
        },
        {
            "id": 3,
            "name_genitive": "подільському",
            "name_adjective": "подільський"
        },
        {
            "id": 4,
            "name_genitive": "печерському",
            "name_adjective": "печерський"
        },
        {
            "id": 5,
            "name_genitive": "оболонському",
            "name_adjective": "оболонський"
        },
        {
            "id": 6,
            "name_genitive": "дарницькому",
            "name_adjective": "дарницький"
        },
        {
            "id": 7,
            "name_genitive": "дніпровському",
            "name_adjective": "дніпровський"
        },
        {
            "id": 8,
            "name_genitive": "деснянському",
            "name_adjective": "деснянський"
        },
        {
            "id": 9,
            "name_genitive": "голосіївському",
            "name_adjective": "голосіївський"
        },
        {
            "id": 10,
            "name_genitive": "шевченківському",
            "name_adjective": "шевченківський"
        }
    ]
    let result = address;
    kyivDistricts.forEach(district => {
        const regex = new RegExp(`у ${district.name_genitive}`, 'gi')
        result = result.replace(regex, district.name_adjective)
    })
    return result;
}