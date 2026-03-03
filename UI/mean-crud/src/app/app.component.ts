import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  title = 'booksapp';
  readonly APIUrl = "http://localhost:5038/api/books/";

  constructor(private http: HttpClient) {}

  books: any = [];
  editingId: any = null;   // Track book being edited

  ngOnInit() {
    this.refreshBooks();
  }

  refreshBooks() {
    this.http.get(this.APIUrl + 'GetBooks').subscribe(data => {
      this.books = data;
    });
  }

  saveBook() {
    var newBook = (<HTMLInputElement>document.getElementById("newBook")).value;
    var newDesc = (<HTMLInputElement>document.getElementById("newDesc")).value;
    var newAuthor = (<HTMLInputElement>document.getElementById("newAuthor")).value;
    var newYear = (<HTMLInputElement>document.getElementById("newYear")).value;
    var newPrice = (<HTMLInputElement>document.getElementById("newPrice")).value;

    var formData = new FormData();
    formData.append("title", newBook);
    formData.append("description", newDesc);
    formData.append("author", newAuthor);
    formData.append("year", newYear.toString());
    formData.append("price", newPrice.toString());

    if (this.editingId) {

      formData.append("id", this.editingId);

      this.http.put(this.APIUrl + 'UpdateBook', formData).subscribe(data => {
        alert(data);
        this.editingId = null;
        this.clearInputs();
        this.refreshBooks();
      });

    } else {

      this.http.post(this.APIUrl + 'AddBook', formData).subscribe(data => {
        alert(data);
        this.clearInputs();
        this.refreshBooks();
      });
    }
  }

  deleteBook(id: any) {
    this.http.delete(this.APIUrl + 'DeleteBook?id=' + id).subscribe(data => {
      alert(data);
      this.refreshBooks();
    });
  }

  editBook(book: any) {
    (<HTMLInputElement>document.getElementById("newBook")).value = book.title;
    (<HTMLInputElement>document.getElementById("newDesc")).value = book.desc;
    (<HTMLInputElement>document.getElementById("newAuthor")).value = book.author;
    (<HTMLInputElement>document.getElementById("newYear")).value = book.year;
    (<HTMLInputElement>document.getElementById("newPrice")).value = book.price;

    this.editingId = book.id;
  }

  clearInputs() {
    (<HTMLInputElement>document.getElementById("newBook")).value = "";
    (<HTMLInputElement>document.getElementById("newDesc")).value = "";
    (<HTMLInputElement>document.getElementById("newAuthor")).value = "";
    (<HTMLInputElement>document.getElementById("newYear")).value = "";
    (<HTMLInputElement>document.getElementById("newPrice")).value = "";
  }
}
