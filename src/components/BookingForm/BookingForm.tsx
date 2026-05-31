import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import styles from './BookingForm.module.css';

interface BookingFormValues {
  name: string;
  email: string;
}

const schema: yup.ObjectSchema<BookingFormValues> = yup.object({
  name: yup.string().trim().required('Name is required'),
  email: yup
    .string()
    .trim()
    .email('Enter a valid email')
    .required('Email is required'),
});

/** Booking request form. On valid submit shows a success notification. */
export default function BookingForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: yupResolver(schema),
    defaultValues: { name: '', email: '' },
  });

  const onSubmit = (data: BookingFormValues) => {
    // No real booking endpoint — confirm success to the user and reset.
    console.info('Booking submitted', data);
    toast.success('Booking successful! We will contact you soon.');
    reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.heading}>
        <h3 className={styles.title}>Book your campervan now</h3>
        <p className={styles.subtitle}>
          Stay connected! We are always ready to help you.
        </p>
      </div>

      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          placeholder="Name*"
          aria-invalid={!!errors.name}
          {...register('name')}
        />
        {errors.name && <span className={styles.error}>{errors.name.message}</span>}
      </div>

      <div className={styles.field}>
        <input
          className={styles.input}
          type="email"
          placeholder="Email*"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
        {errors.email && (
          <span className={styles.error}>{errors.email.message}</span>
        )}
      </div>

      <button type="submit" className={styles.submit} disabled={isSubmitting}>
        Send
      </button>
    </form>
  );
}
