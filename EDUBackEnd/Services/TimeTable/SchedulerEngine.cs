using EDUBackEnd.Models.Timetable.Lesson;
using EDUBackEnd.Models.Timetable.Scheduler;
using EDUBackEnd.Models.Timetable.TimeSlot;

namespace EDUBackEnd.Services.TimeTable
{
    public class SchedulerEngine
    {
        private readonly Random _rng = new();

        public SchedulerResult Generate(SchedulerRequest request)
        {
            // UNWRAP REQUEST
            var courses = request.Courses;
            var teachers = request.Teachers;
            var rooms = request.Rooms;
            var slots = request.TimeSlots;

            int populationSize = request.Options.PopulationSize;
            int generations = request.Options.Generations;
            double mutationRate = request.Options.MutationRate;

            // INITIAL POPULATION
            List<List<Assingment>> population = Enumerable.Range(0, populationSize)
                .Select(_ => CreateRandomTimetable(courses, rooms, slots))
                .ToList();

            // EVOLUTION LOOP
            for (int g = 0; g < generations; g++)
            {
                // Evaluate
                var scored = population
                    .Select(chromo => (Chromo: chromo, Score: CalculateFitness(chromo, courses)))
                    .OrderByDescending(x => x.Score)
                    .ToList();

                // Select top 30%
                int survivors = populationSize / 3;
                population = scored.Take(survivors).Select(x => x.Chromo).ToList();

                // Reproduce until population restored
                while (population.Count < populationSize)
                {
                    var parentA = population[_rng.Next(survivors)];
                    var parentB = population[_rng.Next(survivors)];

                    var child = Crossover(parentA, parentB);

                    if (_rng.NextDouble() < mutationRate)
                        Mutate(child, rooms, slots);

                    population.Add(child);
                }
            }

            // Best result
            var best = population
                .Select(t => (Timetable: t, Score: CalculateFitness(t, courses)))
                .OrderByDescending(x => x.Score)
                .First();

            return new SchedulerResult(
                best.Timetable,
                best.Score,
                "Timetable generated successfully"
            );
        }

        // ───────────────────────────────────────────────────────────────
        // RANDOM TIMETABLE
        // ───────────────────────────────────────────────────────────────
        private List<Assingment> CreateRandomTimetable(
            List<Course> courses,
            List<Room> rooms,
            List<CreatedTimeSlot> slots)
        {
            var result = new List<Assingment>();

            foreach (var course in courses)
            {
                // E.g., Course.Times = how many lessons per week
                int count = course.LessonCount > 0 ? course.LessonCount : 1;

                for (int i = 0; i < count; i++)
                {
                    result.Add(new Assingment
                    {
                        CourseId = course.Id,
                        RoomId = rooms[_rng.Next(rooms.Count)].Id,
                        TimeSlotId = slots[_rng.Next(slots.Count)].Id
                    });
                }
            }

            return result;
        }

        // ───────────────────────────────────────────────────────────────
        // FITNESS FUNCTION
        // ───────────────────────────────────────────────────────────────
        private int CalculateFitness(List<Assingment> timetable, List<Course> courses)
        {
            int score = 1000; // start at 1000 points

            foreach (var a in timetable)
            {
                var course = courses.First(x => x.Id == a.CourseId);

                // Teacher conflict
                if (timetable.Any(x =>
                    x.Id != a.Id &&
                    x.TimeSlotId == a.TimeSlotId &&
                    courses.First(c => c.Id == x.CourseId).TeacherId == course.TeacherId))
                {
                    score -= 50;
                }

                // Student Group conflict
                if (timetable.Any(x =>
                    x.Id != a.Id &&
                    x.TimeSlotId == a.TimeSlotId &&
                    courses.First(c => c.Id == x.CourseId).StudentGroupId == course.StudentGroupId))
                {
                    score -= 50;
                }

                // Room conflict
                if (timetable.Any(x =>
                    x.Id != a.Id &&
                    x.TimeSlotId == a.TimeSlotId &&
                    x.RoomId == a.RoomId))
                {
                    score -= 50;
                }
            }

            return score;
        }

        // ───────────────────────────────────────────────────────────────
        // CROSSOVER
        // ───────────────────────────────────────────────────────────────
        private List<Assingment> Crossover(List<Assingment> a, List<Assingment> b)
        {
            var result = new List<Assingment>();

            for (int i = 0; i < a.Count; i++)
            {
                result.Add(_rng.NextDouble() > 0.5 ? a[i] : b[i]);
            }

            return result;
        }

        // ───────────────────────────────────────────────────────────────
        // MUTATION
        // ───────────────────────────────────────────────────────────────
        private void Mutate(List<Assingment> timetable,
                            List<Room> rooms,
                            List<CreatedTimeSlot> slots)
        {
            var mutation = timetable[_rng.Next(timetable.Count)];

            mutation.RoomId = rooms[_rng.Next(rooms.Count)].Id;
            mutation.TimeSlotId = slots[_rng.Next(slots.Count)].Id;
        }
    }
}
