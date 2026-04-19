import { Injectable } from '@nestjs/common';

@Injectable()
export class ResumeService {
  getBaseResume() {
    return {
      name: 'Gaurav Tayal',
      title: 'Senior Full Stack Engineer',
      skills: [
        'Node.js',
        'React',
        'NextJS',
        'PostgreSQL',
        'MongoDB',
        'JavaScript',
        'TypeScript',
      ],
      experience: [
        {
          company: 'Tech Mahindra',
          achievements: [
            'Scaled system to 10k users',
            'Improved performance by 40%',
          ],
        },
      ],
    };
  }
}
