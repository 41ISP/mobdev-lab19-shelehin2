export const formatDate = (date) =>

(new Date(date)).toLocaleDateString(
    "en-US",
    {
        year:"numeric" ,
        mounth:"long",
        day: "numeric"
    }

)

