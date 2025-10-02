import { useQuery } from '@tanstack/react-query';
import type StudentInterface from '@/types/StudentInterface';
import { getStudentApi } from '@/api/studentsApi';

interface StudentsHookInterface {
  students: StudentInterface[];
}

// const fetchStudents = async (): Promise<StudentInterface[]> => {
//   const res = await fetch('/api/students');
//   if (!res.ok) throw new Error(`Ошибка HTTP: ${res.status} ${res.statusText}`);
//   return res.json();
// };

const useStudents = (): StudentsHookInterface => {
  const { data } = useQuery({
    queryKey: ['students'],
    queryFn: getStudentApi,
  });

  return {
    students: data ?? [],
  };
};

export default useStudents;