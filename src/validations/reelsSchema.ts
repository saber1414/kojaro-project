import * as yup from "yup";

const fileOrString = (label: string, requiredMsg: string) =>
    yup
        .mixed()
        .required(requiredMsg)
        .test("is-valid", `${label} معتبر نیست`, (value) => {
            if (typeof value === "string") return value.trim().length > 0;
            if (value instanceof File) return value.size > 0;
            return false;
        });

export const reelsShcema = yup.object().shape({
    title: yup
        .string()
        .trim()
        .min(5, "حداقل 5 کاراکتر")
        .max(200)
        .required("عنوان الزامی می باشد"),
    reels: fileOrString("ریلز", "ریلز الزامی می باشد"),
    poster: fileOrString("پوستر", "پوستر ریلز الزامی می باشد"),
});

export const updatedReelsShcema = reelsShcema.partial();