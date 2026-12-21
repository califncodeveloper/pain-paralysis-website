export interface EquipmentServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  /** True when the image/copy is still a placeholder awaiting final client assets */
  isPlaceholderImage?: boolean;
}

/**
 * New Services Page Dataset — Hospital Equipment & Clinical Modalities
 * Transcribed directly from the client's handwritten notes (Images 2 & 4).
 *
 * Replace placeholder `image` paths and expand `description` text as the client
 * shares equipment photos and final specifications.
 */
export const equipmentServicesData: EquipmentServiceItem[] = [
  {
    id: "eq-exoskeleton-gait-training",
    title: "Exoskeleton Gait Training",
    category: "Robotic Neuro Rehabilitation",
    description:
      "[PLACEHOLDER: Robotic exoskeleton-assisted gait training supporting walking retraining for stroke, spinal cord injury, and neurological recovery.]",
    image: "/images/services/3d-gait-analysis.webp",
    imageAlt:
      "Exoskeleton Gait Training placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-vr-therapy",
    title: "VR Therapy (Reha Metrics VR & XR System)",
    category: "Neurological Technology",
    description:
      "[PLACEHOLDER: Immersive Virtual Reality (VR) and Extended Reality (XR) therapy using the Reha Metrics system for guided neuro rehabilitation.]",
    image: "/images/services/neuro-physiotherapy.webp",
    imageAlt:
      "VR Therapy Reha Metrics VR and XR System placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-advanced-robotic-neuro-rehab",
    title: "Advanced Robotic Neuro-Rehabilitation",
    category: "Robotic Neuro Rehabilitation",
    description:
      "[PLACEHOLDER: Technology-assisted neuro rehabilitation equipment supporting repetitive, task-specific motor recovery.]",
    image: "/images/services/neuro-physiotherapy.webp",
    imageAlt:
      "Advanced Robotic Neuro-Rehabilitation placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-advanced-physiotherapy",
    title: "Advanced Physiotherapy",
    category: "Physical Rehabilitation",
    description:
      "[PLACEHOLDER: Evidence-guided physiotherapy programs designed to restore mobility, strength, and functional independence.]",
    image: "/images/services/physiotherapy.webp",
    imageAlt:
      "Advanced Physiotherapy placeholder photo — replace with actual hospital photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-chiropractic",
    title: "Chiropractic",
    category: "Spine & Joint Care",
    description:
      "[PLACEHOLDER: Targeted manual spinal and joint care supporting alignment, mobility, and pain relief.]",
    image: "/images/services/chiropractic.webp",
    imageAlt:
      "Chiropractic care placeholder photo — replace with actual hospital photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-robotic-spinal-decompression-4d",
    title: "Robotic Spinal Decompression 4D",
    category: "Spine Care Equipment",
    description:
      "[PLACEHOLDER: Computerized 4D robotic spinal decompression system for non-surgical disc and spine care.]",
    image: "/images/services/spine-decompression.webp",
    imageAlt:
      "Robotic Spinal Decompression 4D placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-high-frequency-laser-therapy",
    title: "High-Frequency Laser Therapy",
    category: "Pain Management Modality",
    description:
      "[PLACEHOLDER: High-frequency therapeutic laser modality supporting tissue recovery and targeted pain relief.]",
    image: "/images/services/laser-therapy.webp",
    imageAlt:
      "High-Frequency Laser Therapy placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-robotic-knee-decompression",
    title: "Robotic Knee Decompression",
    category: "Joint Care Equipment",
    description:
      "[PLACEHOLDER: Non-surgical robotic knee decompression modality designed to reduce joint loading and ease discomfort.]",
    image: "/images/services/knee-decompression.webp",
    imageAlt:
      "Robotic Knee Decompression placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-magneto-therapy",
    title: "Magneto-Therapy",
    category: "Pain Management Modality",
    description:
      "[PLACEHOLDER: Non-invasive magneto-therapy equipment supporting pain management and recovery.]",
    image: "/images/services/emg-therapy.webp",
    imageAlt:
      "Magneto-Therapy placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-cold-plunge",
    title: "Cold Plunge (Ice Bath)",
    category: "Recovery Modality",
    description:
      "[PLACEHOLDER: Temperature-controlled cold plunge / ice bath therapy supporting inflammation management and recovery.]",
    image: "/images/services/aquatic-therapy.webp",
    imageAlt:
      "Cold Plunge ice bath therapy placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-terahertz-therapy",
    title: "Terahertz Therapy",
    category: "Pain Management Modality",
    description:
      "[PLACEHOLDER: Terahertz therapy modality — confirm exact equipment name and clinical specs with client.]",
    image: "/images/services/laser-therapy.webp",
    imageAlt:
      "Terahertz Therapy placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-biofeedback",
    title: "Biofeedback",
    category: "Neurological Technology",
    description:
      "[PLACEHOLDER: Real-time neuromuscular biofeedback training — noted in client reference sheet margin.]",
    image: "/images/services/biofeedback.webp",
    imageAlt:
      "Biofeedback therapy placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
  {
    id: "eq-fes",
    title: "Functional Electrical Stimulation (FES)",
    category: "Neurological Technology",
    description:
      "[PLACEHOLDER: Functional Electrical Stimulation supporting muscle activation and motor retraining — noted in client reference sheet margin.]",
    image: "/images/services/emg-therapy.webp",
    imageAlt:
      "Functional Electrical Stimulation placeholder photo — replace with actual hospital equipment photo",
    isPlaceholderImage: true,
  },
];
