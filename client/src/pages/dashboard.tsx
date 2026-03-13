import { Link, useLocation } from "wouter";
import { Plus, BookOpen, Clock, Trash2, Loader2, PenLine, ArrowLeft } from "lucide-react";
import { useBooks, useCreateBook, useDeleteBook } from "@/hooks/use-books";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/contexts/language-context";

export default function Dashboard() {
  const { t } = useLanguage();
  const { data: books, isLoading } = useBooks();
  const createBook = useCreateBook();
  const deleteBook = useDeleteBook();
  const [, setLocation] = useLocation();

  const handleCreate = () => {
    createBook.mutate(
      { title: "Untitled Masterpiece" },
      {
        onSuccess: (newBook) => {
          setLocation(`/books/${newBook.id}`);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b">
        <div className="h-16 flex items-center justify-between px-8">
          <Link href="/" className="flex items-center text-muted-foreground hover:text-foreground">
            <ArrowLeft className="me-2 h-4 w-4" /> {t.backToHome}
          </Link>
          <LanguageSwitcher />
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 pt-24">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h1 className="text-5xl font-serif text-primary mb-3">{t.yourDrafts}</h1>
            <p className="text-lg text-muted-foreground font-sans max-w-xl">{t.dashboardSubtitle}</p>
          </div>
          <Button
            onClick={handleCreate}
            disabled={createBook.isPending}
            size="lg"
            className="rounded-full shadow-lg shadow-primary/10 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            {createBook.isPending ? (
              <Loader2 className="w-5 h-5 me-2 animate-spin" />
            ) : (
              <Plus className="w-5 h-5 me-2" />
            )}
            {t.startNewStory}
          </Button>
        </header>

        {!books || books.length === 0 ? (
          <div className="text-center py-32 bg-white/50 rounded-3xl border border-dashed border-border/60">
            <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <PenLine className="w-10 h-10 text-primary/40" />
            </div>
            <h3 className="text-2xl font-serif text-primary mb-2">{t.noStoriesTitle}</h3>
            <p className="text-muted-foreground max-w-sm mx-auto mb-8">{t.noStoriesDesc}</p>
            <Button onClick={handleCreate} variant="outline" className="rounded-full">
              {t.writeFirstIdea}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <div
                key={book.id}
                className="group relative bg-card rounded-3xl p-6 border border-border/50 shadow-sm hover:shadow-xl hover:border-border transition-all duration-300 flex flex-col h-full"
              >
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-primary/5 text-primary rounded-xl flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mt-2 -me-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="rounded-2xl">
                        <AlertDialogHeader>
                          <AlertDialogTitle>{t.deleteStoryTitle}</AlertDialogTitle>
                          <AlertDialogDescription>
                            {t.deleteStoryDesc.replace("{title}", book.title || "Untitled")}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="rounded-full">{t.cancel}</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => deleteBook.mutate(book.id)}
                            className="bg-destructive hover:bg-destructive/90 rounded-full"
                          >
                            {t.delete}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>

                  <Link href={`/books/${book.id}`} className="block focus:outline-none">
                    <h3 className="text-2xl font-serif font-medium leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {book.title || "Untitled"}
                    </h3>
                  </Link>
                </div>

                <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {format(new Date(book.createdAt), 'MMM d, yyyy')}
                  </span>
                  {book.generatedStory && (
                    <span className="px-2.5 py-1 bg-blue-600 text-white rounded-full text-xs font-medium">
                      {t.storyReady}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
