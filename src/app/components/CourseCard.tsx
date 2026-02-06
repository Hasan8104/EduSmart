import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Star, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  level: string;
  category: string;
  image: string;
}

export function CourseCard({
  id,
  title,
  instructor,
  price,
  rating,
  students,
  duration,
  level,
  category,
  image,
}: CourseCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
          {category}
        </Badge>
      </div>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline">{level}</Badge>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm" style={{ fontWeight: 600 }}>{rating}</span>
          </div>
        </div>
        <h3 className="mb-2 line-clamp-2" style={{ fontWeight: 600 }}>{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">by {instructor}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{students.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-0 flex items-center justify-between">
        <div>
          <span className="text-2xl text-primary" style={{ fontWeight: 700 }}>
            ${price}
          </span>
        </div>
        <Link to={`/course/${id}`}>
          <Button>View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
