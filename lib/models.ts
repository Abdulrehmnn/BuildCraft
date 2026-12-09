import mongoose, { Schema, models, model } from "mongoose";

const contactSchema = new Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: null },
    projectDetails: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["new", "read", "replied"],
      default: "new",
    },
  },
  { timestamps: true }
);

const newsletterSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const projectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["Commercial", "Residential", "Hospitality"],
    },
    location: { type: String, required: true },
    area: { type: String, required: true },
    year: { type: String, required: true },
    img: { type: String, required: true },
    description: { type: String, default: "" },
    featured: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const serviceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    desc: { type: String, required: true },
    img: { type: String, required: true },
    icon: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const testimonialSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    quote: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    img: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
  },
  { timestamps: true }
);

const teamSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    bio: { type: String, required: true },
    img: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Contact = models.Contact || model("Contact", contactSchema);
export const Newsletter =
  models.Newsletter || model("Newsletter", newsletterSchema);
export const Project = models.Project || model("Project", projectSchema);
export const Service = models.Service || model("Service", serviceSchema);
export const Testimonial =
  models.Testimonial || model("Testimonial", testimonialSchema);
export const Team = models.Team || model("Team", teamSchema);
