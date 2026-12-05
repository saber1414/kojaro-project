import * as yup from "yup";
import { FOLLOW_TARGET_TYPES } from "@/utils/follow";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const followSchema = yup
    .object()
    .shape({
        targetType: yup
            .string()
            .oneOf([...FOLLOW_TARGET_TYPES], "نوع دنبال‌شونده نامعتبر است")
            .required("نوع الزامی است"),

        targetId: yup
            .string()
            .trim()
            .required("شناسه الزامی است")
            .matches(objectIdRegex, "شناسه نامعتبر است"),
    })
    .noUnknown(true, "فیلد ناشناخته ارسال شده");

export const unfollowSchema = followSchema;