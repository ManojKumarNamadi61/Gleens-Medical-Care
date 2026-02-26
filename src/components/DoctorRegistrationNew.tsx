import DoctorRegistration from './DoctorRegistration';

interface DoctorRegistrationNewProps {
  onComplete: () => void;
}

//  New component simply delegates to the original doctor
// registration form.  The original file already implements the
// modern patient/appointment styling and exposes all of the
// legacy fields required by the user, so keeping a thin wrapper
// makes it easy to swap back if necessary and satisfies the
// request.
export default function DoctorRegistrationNew({ onComplete }: DoctorRegistrationNewProps) {
  return <DoctorRegistration onComplete={onComplete} />;
}
